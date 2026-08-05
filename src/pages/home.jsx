import { useSearchParams } from 'react-router';
import CoinCard from '../components/CoinCard';
import LimitSelector from '../components/LimitSelector';
import FilterInput from '../components/FilterInput';
import SortSelector from '../components/SortSelector';
import Spinner from '../components/Spinner';
import { useCoins } from '../hooks/useCoins';
import { useFavorites } from '../hooks/useFavorites';

const LIMITS = [5, 10, 20, 50, 100];
const DEFAULT_FILTER = '';
const DEFAULT_LIMIT = 10;
const DEFAULT_SORT = 'market_cap_desc';

const HomePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const filter = searchParams.get('filter') ?? DEFAULT_FILTER;
  const sortBy = searchParams.get('sort') ?? DEFAULT_SORT;
  const showFavorites = searchParams.get('favorites') === '1';
  const requestedLimit = Number(searchParams.get('limit'));
  const limit = LIMITS.includes(requestedLimit) ? requestedLimit : DEFAULT_LIMIT;

  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const { coins, loading, error } = useCoins(
    showFavorites ? { ids: favorites } : { limit }
  );

  const updateParam = (key, value, defaultValue) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value === defaultValue) {
          next.delete(key);
        } else {
          next.set(key, value);
        }
        return next;
      },
      { replace: true }
    );
  };

  const filteredCoins = coins
    .filter((coin) => {
      return (
        coin.name.toLowerCase().includes(filter.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(filter.toLowerCase())
      );
    })
    .slice()
    .sort((a, b) => {
      switch (sortBy) {
        case 'market_cap_desc':
          return b.market_cap - a.market_cap;
        case 'market_cap_asc':
          return a.market_cap - b.market_cap;
        case 'price_desc':
          return b.current_price - a.current_price;
        case 'price_asc':
          return a.current_price - b.current_price;
        case 'change_desc':
          return b.price_change_percentage_24h - a.price_change_percentage_24h;
        case 'change_asc':
          return a.price_change_percentage_24h - b.price_change_percentage_24h;
        default:
          return 0;
      }
    });

  return (
    <div>
      <h1>🚀 Crypto Dash</h1>
      {loading && <Spinner color='white' />}
      {error && <div className='error'>{error}</div>}

      <div className='top-controls'>
        <FilterInput
          filter={filter}
          onFilterChange={(value) =>
            updateParam('filter', value, DEFAULT_FILTER)
          }
        />
        {!showFavorites && (
          <LimitSelector
            limit={limit}
            onLimitChange={(value) => updateParam('limit', value, DEFAULT_LIMIT)}
          />
        )}
        <SortSelector
          sortBy={sortBy}
          onSortChange={(value) => updateParam('sort', value, DEFAULT_SORT)}
        />
        <button
          className='favorites-toggle'
          aria-pressed={showFavorites}
          onClick={() =>
            updateParam('favorites', showFavorites ? '' : '1', '')
          }
        >
          {showFavorites ? '★ Favorites' : '☆ Favorites'}
        </button>
      </div>

      {!loading && !error && (
        <main className='grid'>
          {filteredCoins.length > 0 ? (
            filteredCoins.map((coin) => (
              <CoinCard
                key={coin.id}
                coin={coin}
                isFavorite={isFavorite(coin.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))
          ) : (
            <p>No matching coins</p>
          )}
        </main>
      )}
    </div>
  );
};

export default HomePage;
