import {
  Armchair,
  Backpack,
  BatteryMedium,
  BellRing,
  MessageSquareOff,
} from "lucide-react";
import Alert from "./components/ui/alert-wrapper/Alert";
import { IAlertType } from "./interfaces";

const App = () => {
  const alertList: IAlertType[] = [
    {
      title: "alert title",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Id repellat, laboriosam quidem harum voluptas",
      alertType: "dangerAlert",
      icon: <BellRing />,
    },
    {
      title: "alert title",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Id repellat, laboriosam quidem harum voluptas",
      alertType: "successAlert",
      icon: <MessageSquareOff />,
    },
    {
      title: "alert title",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Id repellat, laboriosam quidem harum voluptas",
      alertType: "warningAlert",
      icon: <Backpack />,
    },
    {
      title: "alert title",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Id repellat, laboriosam quidem harum voluptas",
      alertType: "infoAlert",
      icon: <Armchair />,
    },
    {
      title: "alert title",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Id repellat, laboriosam quidem harum voluptas",
      alertType: "primaryAlert",
      icon: <BatteryMedium />,
    },
  ];
  return (
    <div className="app">
      {alertList.map((alert) => (
        <Alert
          key={alert.alertType}
          description={alert.description}
          title={alert.title}
          alertType={alert.alertType}
          icon={alert.icon}
        />
      ))}
    </div>
  );
};
export default App;
