import { MdPeople, MdComment, MdSubscriptions } from 'react-icons/md';
import type { Message } from '../../../types/message';

interface ActivityProps {
  messages: Message[];
}

const Activity = ({ messages }: ActivityProps) => {
  const activities = [
    {
      id: 1,
      users: '230 new users',
      action: 'have joined',
      project: 'Ludo World',
      time: '2 hours ago',
      icon: <MdPeople />
    },
    {
      id: 2,
      users: 'Several users',
      action: 'have commented on your post about',
      project: 'Grand Theft Auto V',
      time: '5 hours ago',
      icon: <MdComment />
    },
    {
      id: 3,
      users: '1,500 new users',
      action: 'subscribed to the',
      project: 'CO-PROJECT RED channel',
      time: '12 hours ago',
      icon: <MdSubscriptions />
    }
  ];

  // Filter activities based on available messages
  const visibleActivities = activities.slice(0, Math.max(messages.length, 1));

  return (
    <div className="card activity">
      <h3 className="card__title">Activity ({visibleActivities.length} recent)</h3>
      
      <div className="activity__list">
        {visibleActivities.map((item) => (
          <div key={item.id} className="activity-item">
            <div className="activity-item__icon">
              {item.icon}
            </div>
            <div className="activity-item__content">
              <p className="activity-item__text">
                <strong>{item.users}</strong> {item.action}{' '}
                <strong>{item.project}</strong>
              </p>
              <span className="activity-item__time">{item.time}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="card__footer">
        <a href="#" className="card__link">View all activity</a>
      </div>
    </div>
  );
};

export default Activity;