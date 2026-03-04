import './App.css';

const bandNames = [
  {
    name: 'Dire Straits',
    members: 'Mark Knopfler, David Knopfler, John Illsley, Pick Withers',
    formed: 1977,
  },
  { name: 'Tyler, The Creator', members: 'Tyler Okonma', formed: 2008 },
  {
    name: 'Led Zepplin',
    members: 'Jimmy Page, Robert Plant, John Bonham John Paul Jones',
    formed: 1968,
  },
  {
    name: 'Playboi Carti',
    members: 'Carti',
    formed: '2016',
  },
];

function Welcome() {
  return <h1>Criminally Underated Bands</h1>;
}

function Band({
  name,
  members,
  formed,
}: {
  name: string;
  members: string;
  formed: number;
}) {
  return (
    <>
      <img />
      <h2>{name}</h2>
      <h3>Original Members: {members}</h3>
      <h3>Formed: {formed}</h3>
    </>
  );
}

function BandList() {
  return (
    <>
      {bandNames.map((singleBand) => (
        <Band {...singleBand} />
      ))}
    </>
  );
}

function App() {
  return (
    <>
      <Welcome />
      <BandList />
    </>
  );
}

export default App;
