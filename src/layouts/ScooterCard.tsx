import type { Scooter } from '../api/scooters';
import { Button } from '../components/Button';
import { useScooterStore } from '../stores/scooterStore';

type Props = {
  scooter: Scooter;
  onRent: () => void;
};

export function ScooterCard({ scooter, onRent }: Props) {
  const activeRentalId = useScooterStore((s) => s.activeRentalId);

  return (
    <div style={{ border: '1px solid #ccc', padding: 10 }}>
      <strong>{scooter.model}</strong>
      <div>🔋 {scooter.battery}%</div>

      <Button
        disabled={!scooter.available || !!activeRentalId}
        onClick={onRent}
      >
        {scooter.available ? 'Rent' : 'Unavailable'}
      </Button>
    </div>
  );
}
