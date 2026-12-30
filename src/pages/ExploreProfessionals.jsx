// ExploreProfessionals.jsx — browse editors, designers etc.
import ExploreList from '../components/ExploreList.jsx';
import { getProfessionals } from '../services/creatorService.js';
export default function ExploreProfessionals(){
  return <ExploreList title="Explore Professionals" subtitle="Find editors, designers, writers and more." profiles={getProfessionals()}/>;
}
