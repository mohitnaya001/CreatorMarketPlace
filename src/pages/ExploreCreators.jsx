// ExploreCreators.jsx — browse influencer & UGC profiles.
import ExploreList from '../components/ExploreList.jsx';
import { getCreators } from '../services/creatorService.js';
export default function ExploreCreators(){
  return <ExploreList title="Explore Creators" subtitle="Find influencers and UGC creators for your brand." profiles={getCreators()}/>;
}
