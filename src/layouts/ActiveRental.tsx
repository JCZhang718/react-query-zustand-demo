import { useMutation, useQueryClient } from '@tanstack/react-query';
import { returnScooter } from '../api/scooters';
import { useScooterStore } from '../stores/scooterStore';

export function ActiveRental() {
  const activeRentalId = useScooterStore((s) => s.activeRentalId);
  const setActiveRentalId = useScooterStore((s) => s.setActiveRentalId);
  const qc = useQueryClient();

  const mutation = useMutation({
    mutationFn: returnScooter,
    onSuccess: () => {
      setActiveRentalId(null);
      qc.invalidateQueries({ queryKey: ['scooters'] });
    },
  });

  if (!activeRentalId) return null;

  return (
    <>
      <h3>Active rental</h3>
      <button onClick={() => mutation.mutate(activeRentalId)}>
        Return scooter
      </button>
    </>
  );
}
