import './BrandLogo.css';

const BrandLogo = () => (
  <svg
    className="brand-logo"
    xmlns="http://www.w3.org/2000/svg"
    width="36"
    height="36"
    viewBox="0 0 294 352"
    fill="none"
    role="img"
    aria-labelledby="brand-logo-title"
  >
    <title id="brand-logo-title">CodeWithRahul</title>
    <g className="brand-logo__cutout">
      <path d="M32 32H144C188.18 32 224 67.82 224 112C224 156.18 188.18 192 144 192H64V160H144C170.51 160 192 138.51 192 112C192 85.49 170.51 64 144 64H64V128C46.33 128 32 113.67 32 96V32Z" />
      <path d="M96 96H144C152.84 96 160 103.16 160 112C160 120.84 152.84 128 144 128H96V96Z" />
      <path d="M32 256C32 238.33 46.33 224 64 224V320H32V256Z" />
      <path d="M152.3 224H185.7L241.1 320H207.7Z" />
    </g>
    <g className="brand-logo__shadow">
      <path d="M96 96H144C152.84 96 160 103.16 160 112H96Z" />
      <path d="M256 112C256 173.86 205.86 224 144 224H36V240H144C205.86 240 256 189.86 256 128Z" />
    </g>
    <g className="brand-logo__stroke">
      <path d="M0 0H144C205.86 0 256 50.14 256 112C256 173.86 205.86 224 144 224H64C46.33 224 32 238.33 32 256V320H64V192H96V352H0V256C0 220.65 28.65 192 64 192H144C188.18 192 224 156.18 224 112C224 67.82 188.18 32 144 32H32V96C32 113.67 46.33 128 64 128H144C152.84 128 160 120.84 160 112C160 103.16 152.84 96 144 96H96V128H64V64H144C170.51 64 192 85.49 192 112C192 138.51 170.51 160 144 160H64C28.65 160 0 131.35 0 96V0Z" />
      <path
        fillRule="evenodd"
        d="M107.5 204H207.5L292.9 352H192.9ZM152.3 224H185.7L241.1 320H207.7Z"
      />
    </g>
    <g className="brand-logo__overlap">
      <path d="M64 224H96V240H64Z" />
      <path d="M185.7 224H219L209.8 209.1C200.5 215.2 190.6 220.2 180.3 224Z" />
    </g>
  </svg>
);

export default BrandLogo;
