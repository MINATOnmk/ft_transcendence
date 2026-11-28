import type { IconType } from "react-icons";
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { LuArrowRightToLine } from "react-icons/lu";

interface SettingType {
  title: string;
  description: string;
  Icon: IconType;
  color: string;
  action: () => void;
}

export const SettingCard = ({
  title,
  description,
  action,
  color,
  Icon,
}: SettingType) => {
  return (
    <Card className={`cursor-pointer ${color}`} onClick={() => action()}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-sm font-bold capitalize text-slate-900">
          <Icon />
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
        <CardAction>
          <Button variant="link">
            <LuArrowRightToLine />
          </Button>
        </CardAction>
      </CardHeader>
    </Card>
  );
};