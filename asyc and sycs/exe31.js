async function getUsers() {
  const url = 'https://jsonplaceholder.typicode.com/users';

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const users = await response.json();
    console.log('list of users:', users);
  } catch (error) {
 
    console.error('there was an error:', error);
  }
}

getUsers();