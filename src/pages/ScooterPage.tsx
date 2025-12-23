import { ScooterList } from '../layouts/ScooterList';
import { ActiveRental } from '../layouts/ActiveRental';
import { useScooterStore } from '../stores/scooterStore';

export function ScooterPage() {
  const minBattery = useScooterStore((s) => s.minBattery);
  const setMinBattery = useScooterStore((s) => s.setMinBattery);

  return (
    <>
      <h2>🛴 Scooter Rental</h2>

      <label>
        Min battery: {minBattery}%
        <input
          type="range"
          min={0}
          max={100}
          value={minBattery}
          onChange={(e) => setMinBattery(+e.target.value)}
        />
      </label>

      <ScooterList />
      <ActiveRental />
    </>
  );
}
