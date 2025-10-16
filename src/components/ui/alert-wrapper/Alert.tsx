import "./index.scss";
import { X } from "lucide-react";
import { IAlertType } from "../../../interfaces";

const Alert = (props: IAlertType) => {
  const { title, description, alertType = "dangerAlert", icon } = props;
  return (
    <div className={alertType}>
      <div className="top">
        <div className="left">
          {icon}
          {title && <h3>alert title</h3>}
        </div>
        <X className="pointer" />
      </div>
      {description && (
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia,
          temporibus qui veniam mollitia similique optio voluptates ratione
          soluta natus itaque?
        </p>
      )}
    </div>
  );
};
export default Alert;
