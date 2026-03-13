import { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import DonorCard from './components/DonorCard';
import Loading from './components/Loading';
import EmptyState from './components/EmptyState';
import './App.css';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

function App() {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedBloodGroup, setSelectedBloodGroup] = useState('All');
  const [searchCity, setSearchCity] = useState('');
  const [sortByAvailability, setSortByAvailability] = useState(false);

  const [requestStatuses, setRequestStatuses] = useState(() => {
    const saved = localStorage.getItem('requestStatuses');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('requestStatuses', JSON.stringify(requestStatuses));
  }, [requestStatuses]);

  useEffect(() => {
    const fetchDonors = async () => {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        const data = response.data;

        const transformedData = data.map((user, index) => {
          const bloodGroup = BLOOD_GROUPS[user.id % BLOOD_GROUPS.length];
          const isAvailable = index % 3 !== 0;

          return {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            city: user.address.city,
            bloodGroup,
            isAvailable
          };
        });

        setDonors(transformedData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching donors:', error);
        setLoading(false);
      }
    };

    fetchDonors();
  }, []);

  const handleRequestHelp = (donorId) => {
    setRequestStatuses(prev => ({
      ...prev,
      [donorId]: 'requested'
    }));
  };

  const filteredDonors = donors.filter(donor => {
    const matchesBloodGroup = selectedBloodGroup === 'All' || donor.bloodGroup === selectedBloodGroup;
    const matchesCity = searchCity === '' || donor.city.toLowerCase().includes(searchCity.toLowerCase());
    return matchesBloodGroup && matchesCity;
  });

  const sortedDonors = sortByAvailability
    ? [...filteredDonors].sort((a, b) => {
      return (a.isAvailable === b.isAvailable) ? 0 : a.isAvailable ? -1 : 1;
    })
    : filteredDonors;

  const availableCount = sortedDonors.filter(d => d.isAvailable).length;

  return (
    <div className="app-container">
      <Header availableCount={availableCount} />

      <main>
        <FilterBar
          bloodGroups={BLOOD_GROUPS}
          selectedGroup={selectedBloodGroup}
          onGroupChange={setSelectedBloodGroup}
          searchQuery={searchCity}
          onSearchChange={setSearchCity}
          sortByAvailability={sortByAvailability}
          onSortToggle={() => setSortByAvailability(prev => !prev)}
        />

        {loading ? (
          <Loading />
        ) : sortedDonors.length === 0 ? (
          <EmptyState
            searchQuery={searchCity}
            selectedGroup={selectedBloodGroup}
          />
        ) : (
          <div className="donors-grid">
            {sortedDonors.map(donor => (
              <DonorCard
                key={donor.id}
                donor={donor}
                requestStatus={requestStatuses[donor.id] || null}
                onRequestHelp={handleRequestHelp}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
