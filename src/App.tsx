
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
  const [users, setUsers] = useState([]);

  const getUsers = `https://jsonplaceholder.typicode.com/posts`

  //criando um useEffect para executar essa requisição get apenas uma vez e evitar re renders
  useEffect(()=> {
    const fetchData = async () => {
      await axios
      
      .get(getUsers)

      //quando a requisição é feita com sucesso
      .then((response) => {
        setUsers(response.data)
        return response.data
      })
      
      .catch((error)=> {
        console.log(error)

        if(error.status === 404){
          console.log('houve um erro ao fazer o get de usuarios!')
          return;
        } 

      })

      console.log('caiu fora do catch')
    }
  
    fetchData()
  }, [])


  return (
    <>
      <h1>teste com axios</h1>
      <table>
        {users.map((item: User)=> {
          return(
            <table>
              <thead>
                <tr>
                  <th>{item.title}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{item.body}</td>
                </tr>
              </tbody>
            </table>
          )
        })}
      </table>
    </>
  )
}

export default App
