export const ColorList = (data) => {
  console.log(data.colors)
    return (
        <ul>
          {data.colors.map((color, id) => {
            return <li key={id}><p>{color}</p></li>
          })}
        </ul> 
    )
}