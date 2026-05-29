
import axios from 'axios'
import './App.css'
import { useEffect, useState } from 'react'

interface User {
  id: number,
  title: string,
  body: string
}

function App() {

  //criando uma variavel de estado para receber o get de usuarios (um array de usuarios)
  const [users, setUsers] = useState<User[]>([]);

  const getUsers = `https://jsonplaceholder.typicode.com/posts`

  //criando um useEffect para executar essa requisição get apenas uma vez e evitar re renders
  useEffect(()=> {
    const fetchData = async () => {
      await axios
      
      .get(getUsers)

      .then((response)=> {
        console.log('retorno response:', response)
        setUsers(response.data)
      })
      
      .catch((error)=> {
        console.log(error)

        if(error.status === 404){
          console.log('houve um erro ao fazer o get de usuarios!')
          return;
        } 

      })
    }
  
    fetchData()
  }, [])


  return (
    <>
      <h1>teste com axios</h1>
        <table>
          <thead>
            <tr>
              <th>id</th>
              <th>title</th>
              <th>description</th>
            </tr>
          </thead>
          <tbody>
            {users.map((item)=> {
              return(
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.title}</td>
                  <td>{item.body}</td>
                </tr>
              )
            })}
            
          </tbody>
        </table>
    </>
  )
}

export default App
