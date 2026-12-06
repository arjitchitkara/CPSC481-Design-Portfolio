/*
  All routes in one place. If you add a page, add its route here.

  Route                     Page                    Owner
  /                         HomePage                Search
  /search?q=coffee+cup      SearchResultsPage       Search
  /city-item/:id            CityItemPage             Search
  /a-z                      AZDirectoryPage         Search
  /item/:id                 ItemPage                Item pages
  /locations?item=dresser   DropOffLocationsPage    Drop-off
  /locations/:id            LocationDetailsPage     Drop-off
  /ai?item=pizza-box        AIChatPage              AI + photo
  /identify                 IdentifyPage            AI + photo
  /identify/match/:id       LikelyMatchPage         AI + photo
  /identify/failed          IdentifyFailedPage      AI + photo
  /dev/components           ComponentsPreview       Setup (for the team only)
*/
import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./ScrollToTop.jsx";

import HomePage from "./pages/search/HomePage.jsx";
import SearchResultsPage from "./pages/search/SearchResultsPage.jsx";
import CityItemPage from "./pages/search/CityItemPage.jsx";
import AZDirectoryPage from "./pages/search/AZDirectoryPage.jsx";
import ItemPage from "./pages/item/ItemPage.jsx";
import DropOffLocationsPage from "./pages/dropoff/DropOffLocationsPage.jsx";
import LocationDetailsPage from "./pages/dropoff/LocationDetailsPage.jsx";
import AIChatPage from "./pages/ai/AIChatPage.jsx";
import IdentifyPage from "./pages/ai/IdentifyPage.jsx";
import LikelyMatchPage from "./pages/ai/LikelyMatchPage.jsx";
import IdentifyFailedPage from "./pages/ai/IdentifyFailedPage.jsx";
import HowItWorksPage from "./pages/HowItWorksPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import ComponentsPreview from "./pages/ComponentsPreview.jsx";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchResultsPage />} />
        <Route path="/city-item/:id" element={<CityItemPage />} />
        <Route path="/a-z" element={<AZDirectoryPage />} />
        <Route path="/item/:id" element={<ItemPage />} />
        <Route path="/locations" element={<DropOffLocationsPage />} />
        <Route path="/locations/:id" element={<LocationDetailsPage />} />
        <Route path="/ai" element={<AIChatPage />} />
        <Route path="/identify" element={<IdentifyPage />} />
        <Route path="/identify/match/:id" element={<LikelyMatchPage />} />
        <Route path="/identify/failed" element={<IdentifyFailedPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/dev/components" element={<ComponentsPreview />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
