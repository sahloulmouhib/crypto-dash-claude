import { Link } from 'react-router';

const CoinCard = ({ coin, isFavorite, onToggleFavorite }) => {
  // The whole card is a Link, so the star has to cancel the navigation itself.
  const handleToggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleFavorite(coin.id);
  };

  return (
    <Link to={`/coin/${coin.id}`}>
      <div className='coin-card'>
        <div className='coin-header'>
          <img src={coin.image} alt={coin.name} className='coin-image' />
          <div>
            <h2>{coin.name}</h2>
            <p className='symbol'>{coin.symbol.toUpperCase()}</p>
          </div>
          <button
            className='favorite-button'
            aria-pressed={isFavorite}
            aria-label={
              isFavorite
                ? `Remove ${coin.name} from favorites`
                : `Add ${coin.name} to favorites`
            }
            onClick={handleToggleFavorite}
          >
            {isFavorite ? '★' : '☆'}
          </button>
        </div>
        <p>Price: ${coin.current_price.toLocaleString()}</p>
        <p
          className={
            coin.price_change_percentage_24h >= 0 ? 'positive' : 'negative'
          }
        >
          {coin.price_change_percentage_24h.toFixed(2)} %
        </p>
        <p>Market Cap: {coin.market_cap.toLocaleString()}</p>
      </div>
    </Link>
  );
};

export default CoinCard;
