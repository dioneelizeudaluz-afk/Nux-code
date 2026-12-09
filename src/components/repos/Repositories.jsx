import { useEffect, useState, useMemo } from 'react';
import { Search, FolderGit2, Lock, Globe, GitBranch } from 'lucide-react';
import { github } from '../../lib/github';
import { formatDate } from '../../lib/utils';
import { Spinner } from '../ui/Spinner';
import { EmptyState } from '../ui/EmptyState';

export function Repositories(props) {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(function () {
    let cancelled = false;
    (async function () {
      try {
        const data = await github.listRepos();
        if (!cancelled) setRepos(data);
      } catch (e) {
        if (!cancelled) setError(e.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return function () { cancelled = true; };
  }, []);

  const filtered = useMemo(function () {
    return repos.filter(function (r) {
      if (filter === 'private' && !r.private) return false;
      if (filter === 'public' && r.private) return false;
      if (query) {
        const q = query.toLowerCase();
        const name = r.name.toLowerCase();
        const desc = (r.description || '').toLowerCase();
        if (name.indexOf(q) === -1 && desc.indexOf(q) === -1) return false;
      }
      return true;
    });
  }, [repos, query, filter]);

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 space-y-4">
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          value={query}
          onChange={function (e) { setQuery(e.target.value); }}
          placeholder="Pesquisar repositorios"
          className="w-full h-11 pl-9 pr-3 rounded-lg bg-navy-700/60 border border-electric/15 focus:border-electric outline-none text-sm text-slate-100 placeholder:text-slate-500"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {[{ k: 'all', l: 'Todos' }, { k: 'public', l: 'Publicos' }, { k: 'private', l: 'Privados' }].map(function (opt) {
          const on = filter === opt.k;
          return (
            <button
              key={opt.k}
              onClick={function () { setFilter(opt.k); }}
              className={'px-3 h-8 rounded-full text-xs whitespace-nowrap transition-colors ' + (on ? 'bg-electric text-white' : 'glass text-slate-400 hover:text-slate-200')}
            >
              {opt.l}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Spinner size={28} />
        </div>
      ) : error ? (
        <div className="text-red-400 text-sm glass rounded-xl p-4">{error}</div>
      ) : filtered.length === 0 ? (
        <EmptyState icon={<FolderGit2 size={28} />} title="Nenhum repositorio" description={query ? 'Nada corresponde a pesquisa.' : 'Sem repositorios disponiveis.'} />
      ) : (
        <div className="space-y-2">
          {filtered.map(function (r) {
            return (
              <button
                key={r.id}
                onClick={function () { props.onOpenRepo(r); }}
                className="w-full glass rounded-xl p-3.5 text-left hover:border-electric/40 transition-all active:scale-[0.99]"
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-electric/10 flex items-center justify-center text-electric shrink-0">
                    <FolderGit2 size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-slate-100 truncate">{r.name}</span>
                      {r.private ? <Lock size={12} className="text-amber-400 shrink-0" /> : <Globe size={12} className="text-slate-500 shrink-0" />}
                    </div>
                    {r.description ? <p className="text-xs text-slate-400 mt-0.5 line-clamp-2">{r.description}</p> : null}
                    <div className="flex items-center gap-3 mt-2 text-[11px] text-slate-500 flex-wrap">
                      {r.language ? (
                        <span className="flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-electric" />
                          {r.language}
                        </span>
                      ) : null}
                      <span className="flex items-center gap-1">
                        <GitBranch size={10} />
                        {r.default_branch}
                      </span>
                      <span>{formatDate(r.updated_at)}</span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
