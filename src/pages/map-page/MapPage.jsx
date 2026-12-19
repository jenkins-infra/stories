import StoryMap from '../../components/map/StoryMap.jsx';
import { getPageMeta } from '../../utils/meta.js';
import 'leaflet/dist/leaflet.css';

export function meta() {
  return getPageMeta([{ title: 'Jenkins User Stories - Map' }]);
}

const MapPage = () => {
  return (
    <>
      <StoryMap />
    </>
  );
};

export default MapPage;
