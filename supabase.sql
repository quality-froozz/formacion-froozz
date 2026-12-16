-- Formación Froozz: tabla de resultados y permisos.
-- Pegar entero en Supabase > SQL Editor > New query, y pulsar Run.

create table if not exists public.resultados (
  id uuid primary key,
  token uuid not null,
  nombre text not null,
  area text,
  estado text,
  nota integer,
  aciertos integer,
  preguntas integer,
  aprobado boolean default false,
  terminado boolean default false,
  datos jsonb not null default '{}'::jsonb,
  empezado timestamptz default now(),
  actualizado timestamptz default now()
);

alter table public.resultados enable row level security;

-- Nadie sin sesión puede leer ni tocar la tabla directamente.
revoke all on public.resultados from anon, authenticated;

-- Solo la responsable (con su usuario de Supabase) puede leer y borrar resultados.
grant select, delete on public.resultados to authenticated;
drop policy if exists "responsable lee" on public.resultados;
create policy "responsable lee" on public.resultados for select to authenticated
  using ((auth.jwt() ->> 'email') = 'celia.peris@itfruit.com');
drop policy if exists "responsable borra" on public.resultados;
create policy "responsable borra" on public.resultados for delete to authenticated
  using ((auth.jwt() ->> 'email') = 'celia.peris@itfruit.com');

-- Los empleados guardan su progreso solo a través de esta función:
-- cada persona tiene un id y un token secreto en su navegador, y solo puede
-- crear su fila o actualizar la suya.
create or replace function public.guardar_resultado(
  p_id uuid, p_token uuid, p_nombre text, p_area text, p_estado text,
  p_nota integer, p_aciertos integer, p_preguntas integer,
  p_aprobado boolean, p_terminado boolean, p_datos jsonb
) returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_nombre is null or length(trim(p_nombre)) < 3 or length(p_nombre) > 120 then
    raise exception 'nombre no válido';
  end if;
  if octet_length(p_datos::text) > 200000 then
    raise exception 'datos demasiado grandes';
  end if;
  insert into resultados (id, token, nombre, area, estado, nota, aciertos, preguntas, aprobado, terminado, datos, empezado, actualizado)
  values (p_id, p_token, trim(p_nombre), left(p_area, 60), left(p_estado, 30), p_nota, p_aciertos, p_preguntas, coalesce(p_aprobado, false), coalesce(p_terminado, false), coalesce(p_datos, '{}'::jsonb), now(), now())
  on conflict (id) do update set
    nombre = excluded.nombre, area = excluded.area, estado = excluded.estado,
    nota = excluded.nota, aciertos = excluded.aciertos, preguntas = excluded.preguntas,
    aprobado = excluded.aprobado, terminado = excluded.terminado,
    datos = excluded.datos, actualizado = now()
  where resultados.token = p_token;
end;
$$;

revoke all on function public.guardar_resultado(uuid, uuid, text, text, text, integer, integer, integer, boolean, boolean, jsonb) from public;
grant execute on function public.guardar_resultado(uuid, uuid, text, text, text, integer, integer, integer, boolean, boolean, jsonb) to anon, authenticated;
