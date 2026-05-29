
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

  const usersApi = `https://jsonplaceholder.typicode.com/posts`

  //criando um useEffect para executar essa requisição get apenas uma vez e evitar re renders
  useEffect(()=> {
    const fetchData = async () => {
      try {
        const response = await axios.get(usersApi)
        setUsers(response.data)
      } catch (err) {
          console.error('houve um erro ao fazer o get de usuarios!', err)
          return;
      }
    }
  
    //chamando a funcao para trazer os usuarios
    fetchData()
  }, [])


  //create a new post
  const createPost = async() => {
    try {
      const response = await axios.post(usersApi, {
        title: "getulio",
        body: "lorem lorem lorem"
      }) 
      console.log(response.data)
    } catch (err) {
      console.error('there was an error to create a new post', err)
    }
  }

  //update a post
  const updatePost = async() => {
    try {
      const response = await axios.put(`${usersApi}/1`, {
        title: "getulio 1",
        body: 'lorem lorem lorem 1'
      })
      console.log(response.data)
    } catch (err) {
      console.error('there was an error updating the user:',err)
    }
  }


  return (
    <>
      <h1>teste com axios</h1>

      <button onClick={createPost}>create post</button>
      <button onClick={updatePost}>update post</button>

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
