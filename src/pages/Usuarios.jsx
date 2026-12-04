/**
 * Muestra el directorio de estudiantes y mentores con filtros por texto y rol.
 * Los registros provienen de `usersListData`; useState mantiene `query` y
 * `roleFilter` para calcular las coincidencias visibles.
 *
 * @returns {JSX.Element} Tabla filtrable o mensaje sin coincidencias.
 */
import React, { useState } from 'react';
import { Search, Users } from 'lucide-react';
import { usersListData } from '../data/mockData';

export default function Usuarios() {
  const [query, setQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('Todos');

  const filtered = usersListData.filter((u) => {
    const matchQuery =
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.area.toLowerCase().includes(query.toLowerCase()) ||
      u.role.toLowerCase().includes(query.toLowerCase());
    const matchRole =
      roleFilter === 'Todos'
        ? true
        : roleFilter === 'Mentor'
        ? u.role.toLowerCase().includes('mentor')
        : u.role.toLowerCase().includes('estudiante');
    return matchQuery && matchRole;
  });

  return (
    <div className="ea-card overflow-hidden">
      <div className="p-5 border-b border-silver/60 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h3 className="font-extrabold text-anthracite text-base">Comunidad y Mentores</h3>
          <p className="text-xs text-slate-nav mt-0.5">
            Estudiantes activos y especialistas de distintas áreas de Educa Academic
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex gap-1.5">
            {['Todos', 'Estudiante', 'Mentor'].map((r) => (
              <button
                key={r}
                onClick={() => setRoleFilter(r)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  roleFilter === r
                    ? 'bg-anthracite text-smoke'
                    : 'bg-smoke text-slate-nav hover:text-anthracite'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-nav absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por nombre o área..."
              className="border border-silver rounded-xl pl-9 pr-3.5 py-1.5 text-sm w-56"
            />
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="p-12 text-center space-y-2">
          <Users className="w-8 h-8 text-slate-nav mx-auto" />
          <p className="text-sm font-bold text-anthracite">Sin coincidencias en el directorio</p>
          <p className="text-xs text-slate-nav">Prueba con otro nombre, rol o área de conocimiento.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-smoke/70 text-slate-nav text-xs uppercase border-b border-silver/60">
              <tr>
                <th className="px-5 py-3.5 font-bold">Nombre</th>
                <th className="px-5 py-3.5 font-bold">Usuario</th>
                <th className="px-5 py-3.5 font-bold">Área</th>
                <th className="px-5 py-3.5 font-bold">Rol</th>
                <th className="px-5 py-3.5 font-bold">Estado</th>
                <th className="px-5 py-3.5 font-bold">Promedio</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-silver/40">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-smoke/40 transition">
                  <td className="px-5 py-3.5 font-bold text-anthracite">{u.name}</td>
                  <td className="px-5 py-3.5 text-slate-nav font-mono text-xs">{u.handle}</td>
                  <td className="px-5 py-3.5 text-xs text-slate-nav font-medium">{u.area}</td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                        u.role.toLowerCase().includes('mentor')
                          ? 'bg-marigold/20 text-anthracite'
                          : 'bg-smoke text-anthracite'
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-xs font-bold text-anthracite bg-smoke border border-silver/70 px-2.5 py-0.5 rounded-full">
                      {u.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 font-extrabold text-anthracite">{u.avg ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
