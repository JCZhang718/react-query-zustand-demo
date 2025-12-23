import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchScooters, rentScooter } from '../api/scooters';
import { ScooterCard } from './ScooterCard';
import { useScooterStore } from '../stores/scooterStore';

export function ScooterList() {
  const minBattery = useScooterStore((s) => s.minBattery);
  const setActiveRentalId = useScooterStore((s) => s.setActiveRentalId);
  const qc = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['scooters'],
    queryFn: fetchScooters,
    refetchInterval: 5000,
  });

  const rent = useMutation({
    mutationFn: rentScooter,
    onSuccess: ({ scooterId }) => {
      setActiveRentalId(scooterId);
      qc.invalidateQueries({ queryKey: ['scooters'] });
    },
  });

  if (isLoading) return <p>Loading…</p>;

  return (
    <>
      {data!
        .filter((s) => s.battery >= minBattery)
        .map((s) => (
          <ScooterCard
            key={s.id}
            scooter={s}
            onRent={() => rent.mutate(s.id)}
          />
        ))}
    </>
  );
}
