import { useMemo } from 'react';
import type { User } from '../../../types/user';
import { useCountUp } from '../../../hooks/useCountUp';

interface UserListProps {
  users: User[];
}

const UserListItem = ({ user, index }: { user: User; index: number }) => {
  // Use useMemo to keep the same random value on re-renders
  const finalAmount = useMemo(() => Math.floor(Math.random() * 3000 + 1000), []);
  const displayAmount = useCountUp(finalAmount, 2000);

  return (
    <div className="user-list-item">
      <div className="user-list-item__avatar">
        <img 
          src={`https://i.pravatar.cc/40?img=${index + 10}`} 
          alt={user.name} 
        />
      </div>
      <div className="user-list-item__info">
        <div className="user-list-item__name">{user.name}</div>
        <div className="user-list-item__subtitle">Marketing Coordinator</div>
      </div>
      <div className="user-list-item__amount">
        ${displayAmount.toLocaleString()}
      </div>
    </div>
  );
};

const UserList = ({ users }: UserListProps) => {
  return (
    <div className="card user-list">
      <div className="user-list__list">
        {users.map((user, index) => (
          <UserListItem key={user.id} user={user} index={index} />
        ))}
      </div>

      <div className="card__footer">
        <a href="#" className="card__link">View all users</a>
      </div>
    </div>
  );
};

export default UserList;