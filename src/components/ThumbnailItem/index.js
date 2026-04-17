// Write your code here.
import './index.css'

const ThumbnailItem = props => {
  const {eachNaturePicture, updatePicture, isActive} = props

  const {id, thumbnailUrl, thumbnailAltText} = eachNaturePicture
  const buttonstyle = isActive ? 'fade' : ''
  const onClickThumbnail = () => {
    updatePicture(id)
  }
  return (
    <li className="ThumbnailItemCard">
      <button
        type="button"
        onClick={onClickThumbnail}
        className={`btnStyle ${buttonstyle}`}
      >
        <img src={thumbnailUrl} alt={thumbnailAltText} />
      </button>
    </li>
  )
}

export default ThumbnailItem
