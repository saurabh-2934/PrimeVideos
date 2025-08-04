// Write your code here
import ReactPlayer from 'react-player'
import Popup from 'reactjs-popup'
import {IoMdClose} from 'react-icons/io'

import './index.css'

const MovieItem = props => {
  const {eachData} = props
  return (
    <div className="popup-container">
      <Popup
        modal
        trigger={
          <img
            src={eachData.thumbnailUrl}
            alt="thumbnail"
            className="thumbnail"
          />
        }
      >
        {close => (
          <div className="videoContainer">
            <button
              type="button"
              className="trigger-button"
              onClick={() => close()}
              data-testid="closeButton"
            >
              <IoMdClose />
              <div className="videoPlayer">
                <ReactPlayer url={eachData.videoUrl} controls="true" />
              </div>
            </button>
          </div>
        )}
      </Popup>
    </div>
  )
}

export default MovieItem
