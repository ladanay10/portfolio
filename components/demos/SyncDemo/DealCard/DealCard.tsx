import { Logo } from "@/components/ui/Logo";
import { DEAL, STAGES } from "../constants";
import { styles } from "./styles";

type Props = {
  stage: number;
  onChoose: (stage: number) => void;
};

/** The deal on the HubSpot side, with its stage to change. */
export function DealCard({ stage, onChoose }: Props) {
  return (
    <div className={styles.card}>
      <p className={styles.brand}>
        <Logo name="HubSpot" className={styles.logo} />
        HubSpot
      </p>
      <p className={styles.deal}>{DEAL.name}</p>
      <div className={styles.stages} role="group" aria-label="Deal stage">
        {STAGES.map((name, i) => (
          <button key={name} type="button" className={styles.stage} aria-pressed={i === stage} onClick={() => onChoose(i)}>
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
