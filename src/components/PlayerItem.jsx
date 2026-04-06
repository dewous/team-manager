import { useState } from "react";

function PlayerItem({ player, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(player.name);
  const [editRole, setEditRole] = useState(player.role);

  const handleSave = () => {
    if (!editName) return;
    onEdit(player.id, { name: editName, role: editRole });
    setIsEditing(false);
  };

  return (
    <div className={`player-item ${player.role}`}>
      {isEditing ? (
        <>
          <input value={editName} onChange={(e) => setEditName(e.target.value)} />
          <select value={editRole} onChange={(e) => setEditRole(e.target.value)}>
            <option value="assault">Штурмовик</option>
            <option value="sniper">Снайпер</option>
            <option value="support">Поддержка</option>
          </select>
          <button className="add-btn" onClick={handleSave}>Сохранить</button>
          <button className="delete-btn" onClick={() => setIsEditing(false)}>Отменить</button>
        </>
      ) : (
        <>
          <span>{player.name} ({player.role})</span>
          <div>
            <button className="add-btn" onClick={() => setIsEditing(true)} style={{marginRight:'4px'}}>Редактировать</button>
            <button className="delete-btn" onClick={() => onDelete(player.id)}>Удалить</button>
          </div>
        </>
      )}
    </div>
  );
}

export default PlayerItem;