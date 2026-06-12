import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import Home from "@/pages/Home";
import ActivityDetail from "@/pages/ActivityDetail";
import ClubDetail from "@/pages/ClubDetail";
import RegistrationManagement from "@/pages/Management";
import Profile from "@/pages/Profile";
import MyRegistrations from "@/pages/Profile/MyRegistrations";
import MyFavorites from "@/pages/Profile/MyFavorites";
import MyFollowing from "@/pages/Profile/MyFollowing";
import PointRecords from "@/pages/Profile/PointRecords";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/activity/:id" element={<ActivityDetail />} />
            <Route path="/club/:id" element={<ClubDetail />} />
            <Route path="/management/:id" element={<RegistrationManagement />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/profile/registrations" element={<MyRegistrations />} />
            <Route path="/profile/favorites" element={<MyFavorites />} />
            <Route path="/profile/following" element={<MyFollowing />} />
            <Route path="/profile/points" element={<PointRecords />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
