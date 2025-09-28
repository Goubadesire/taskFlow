import { Link } from "react-router-dom";
import { FaLandmarkFlag } from "react-icons/fa6";
import { GoTasklist } from "react-icons/go";
import { LiaMoneyBillWaveAltSolid } from "react-icons/lia";
import { FaBook } from "react-icons/fa";
import { IoSettingsOutline } from "react-icons/io5";
import { IoExitOutline } from "react-icons/io5";



export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-base-200 ">
      <div className="w-full bg-blue-800 px-4 py-8 text-center font-bold text-2xl text-white">
        <h1>TaskFlow</h1>
      </div>
      <ul className="menu w-full mt-5 text-lg">
        <li>
          <Link to="/dashboard" className="flex items-center w-full gap-4 w-full">
            <FaLandmarkFlag /> Dashboard
          </Link>
        </li>
        <li>
          <Link to="/taches" className="flex items-center gap-2">
            <GoTasklist color="#E34234"/> Tâches
          </Link>
        </li>
        <li>
          <Link to="/finances" className="flex items-center gap-2">
            <LiaMoneyBillWaveAltSolid color="#4CAF50"/> Finances
          </Link>
        </li>
        <li>
          <Link to="/etudes" className="flex items-center gap-2">
            <FaBook color="#42A5F5"/> Études
          </Link>
        </li>
        <li>
          <Link to="#" className="flex items-center gap-2">
            <IoExitOutline color="#E53935"/> Déconnexion
          </Link>
        </li>
      </ul>
    </div>
  );
}
