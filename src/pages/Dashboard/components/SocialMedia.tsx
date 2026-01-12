import { FaFacebook, FaTwitter, FaYoutube } from "react-icons/fa";

const SocialMedia = () => {
  const platforms = [
    {
      name: "Facebook",
      icon: <FaFacebook />,
      percentage: 42,
      color: "#1877F2",
    },
    { name: "Twitter", icon: <FaTwitter />, percentage: 20, color: "#1DA1F2" },
    { name: "Youtube", icon: <FaYoutube />, percentage: 25, color: "#FF0000" },
  ];

  return (
    <div className="card social-media">
      <h3 className="card__title">Social media</h3>

      <div className="social-media__list">
        {platforms.map((platform) => (
          <div key={platform.name} className="social-item">
            <div
              className="social-item__icon"
              style={{ color: platform.color }}
            >
              {platform.icon}
            </div>
            <div className="social-item__info">
              <span className="social-item__name">{platform.name}</span>
              <div className="social-item__bar">
                <div
                  className="social-item__progress"
                  style={{
                    width: `${platform.percentage}%`,
                    backgroundColor: platform.color,
                  }}
                ></div>
              </div>
            </div>
            <span className="social-item__percentage">
              {platform.percentage}%
            </span>
          </div>
        ))}
      </div>

      <div className="card__footer">
        <a href="#" className="card__link">
          View all social media
        </a>
      </div>
    </div>
  );
};

export default SocialMedia;
