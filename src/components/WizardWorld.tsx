import styled from "styled-components";
import type { Elixir } from "../interfaces/Elixir";

type Props = {
  data: Elixir[];
};

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
  padding: 16px;
`;

const Card = styled.div`
  border: 2px solid #222;
  border-radius: 10px;
  padding: 12px;
  background: #111;
`;

const Title = styled.h2`
  margin: 0 0 8px 0;
`;

const Label = styled.p`
  margin: 6px 0;
  opacity: 0.9;
`;

export default function WizardWorld({ data }: Props) {
  return (
    <Grid>
      {data.map((e) => (
        <Card key={e.id}>
          <Title>{e.name}</Title>

          <Label>
            <b>Difficulty:</b> {e.difficulty ?? "Unknown"}
          </Label>

          <Label>
            <b>Effect:</b> {e.effect ?? "None listed"}
          </Label>

          <Label>
            <b>Side Effects:</b> {e.sideEffects ?? "None listed"}
          </Label>

          <Label>
            <b>Characteristics:</b> {e.characteristics ?? "None listed"}
          </Label>

          <Label>
            <b>Ingredients:</b> {e.ingredients?.length ?? 0}
          </Label>
        </Card>
      ))}
    </Grid>
  );
}