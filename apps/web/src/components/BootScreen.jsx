// Decorative signal amplitudes, expressed as percentages.
// These are not real measured RF signal values.
const SIGNAL_HEIGHTS = [18, 32, 55, 34, 72, 48, 80, 61, 36, 22];

const BootScreen = () => {
  return (
    <div className="boot-screen" role="status" aria-label="Opening website">
      <div className="signal-visualiser" aria-hidden="true">
        {SIGNAL_HEIGHTS.map((height, index) => (
          <span
            key={index}
            className="signal-bar"
            style={{
              '--signal-height': `${height}%`,
              '--signal-delay': `${index * 45}ms`,
            }}
          />
        ))}
      </div>

      <span className="boot-status" aria-hidden="true">
        MSA / SIGNAL ACQUIRED
      </span>
    </div>
  );
};

export default BootScreen;
