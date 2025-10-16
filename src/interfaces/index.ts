type AlertTye = "dangerAlert" | "successAlert" | "warningAlert" | "infoAlert";
export interface IAlertType {
  title: string;
  description: string;
  alertType: AlertTye;
  icon: React.ReactNode;
}
