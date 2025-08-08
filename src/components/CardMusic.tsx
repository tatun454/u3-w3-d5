import React from "react";

interface CardMusicProps {
  imageSrc: string;
  title: string;
  subtitle?: string;
  isRadio?: boolean;
  className?: string;
}

const CardMusic: React.FC<CardMusicProps> = ({
  imageSrc,
  title,
  subtitle,
  isRadio,
  className,
}) => {
  return (
    <div className={`card bg-secondary text-light h-100 ${className || ""}`}>
      <img src={imageSrc} className="card-img-top" alt={title} />
      <div className="card-body p-2">
        <h5 className="card-title mb-1" style={{ fontSize: "0.9rem" }}>
          {title}
        </h5>
        {subtitle && (
          <p
            className="card-text mb-0"
            style={{ fontSize: "0.8rem", color: "#ccc" }}
          >
            {subtitle}
          </p>
        )}
        {isRadio && (
          <span className="badge bg-dark text-light position-absolute top-0 end-0 m-2">
            Radio
          </span>
        )}
      </div>
    </div>
  );
};

export default CardMusic;
