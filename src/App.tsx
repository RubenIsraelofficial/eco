import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import SignIn from './pages/SignIn';
import Onboarding from './pages/Onboarding';
import HomeMap from './pages/HomeMap';
import SelectRide from './pages/SelectRide';
import BookingConfirmation from './pages/BookingConfirmation';
import DriverTracking from './pages/DriverTracking';
import TripInProgress from './pages/TripInProgress';
import Payment from './pages/Payment';
import RideHistory from './pages/RideHistory';
import ProfileSettings from './pages/ProfileSettings';
import Impact from './pages/Impact';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/sign-in" replace />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/home-map" element={<HomeMap />} />
        <Route path="/select-ride" element={<SelectRide />} />
        <Route path="/booking-confirmation" element={<BookingConfirmation />} />
        <Route path="/driver-tracking" element={<DriverTracking />} />
        <Route path="/trip-in-progress" element={<TripInProgress />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/ride-history" element={<RideHistory />} />
        <Route path="/profile-settings" element={<ProfileSettings />} />
        <Route path="/impact" element={<Impact />} />
      </Routes>
    </Router>
  );
}

export default App;
