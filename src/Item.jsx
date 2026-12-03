export default function Item({ item, onPack, onDelete }) {
  const { id, title, quantity, packed } = item;
  return (
    <li className={packed && "packed-item"}>
      <input onChange={() => onPack(id)} type="checkbox" checked={packed} />
      <div>
        {quantity} {title}{" "}
        <button className="btn-delete" onClick={() => onDelete(id)}>
          ❌
        </button>
      </div>
    </li>
  );
}
