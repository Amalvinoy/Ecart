import { Link } from "react-router-dom";

function Card({ item }) {
  if (!item) return null;

  return (
    <div>
    {item.map(item => (
      <div className="card" key={item.id}>
        <img src={item.thumbnail} alt={item.title} />
        <h2>{item.title}</h2>
        <p>{item.description}</p>
      </div>
    ))}
    </div>
  );
}

export default Card;
