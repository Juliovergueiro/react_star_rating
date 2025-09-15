import { useState } from 'react';

export default function StarRating({ starCount = 5 }) {

const [starValue, setStarValue] = useState();
const [hoverValue, setHoverValue] = useState();

console.log(starValue)

return (
<div className="container">
  {new Array(starCount).fill(0).map((value, index) => {
    return <span key={index}
  className={index < starValue || index < hoverValue ? "gold" : ""}
  onMouseEnter={() => setHoverValue(index + 1)}          onMouseLeave={() => setHoverValue(null)}
  onClick={() => setStarValue(index + 1)}>&#9733;</span>
})}
</div>
)

}