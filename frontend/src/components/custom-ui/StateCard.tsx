import type { IconType } from "react-icons";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

type StateCardProps = {
  title: string;
  subtitle: string;
  number: number;
  Icon: IconType;
  primary?: boolean;
};

export const StateCard = ({ title, subtitle, number, Icon, primary = false }: StateCardProps) => {
  return (
    <Card
      className={`w-full globale-card-style ${primary && "bg-(--primary-color)! text-white!"}`}
    >
      <CardHeader>
        <CardTitle
          className={`flex items-center gap-2 text-sm font-bold capitalize text-slate-900 ${primary ? "text-white" : "text-slate-900"}`}
        >
          {Icon && (
            <Icon />
          )}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <h2 className="text-3xl font-extrabold capitalize">{number}</h2>
        <p>{subtitle}</p>
      </CardContent>
    </Card>
  );
};
