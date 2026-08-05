import { getPayload } from "payload"
import config  from "@payload-config"


const payload = await getPayload({config})
const seletions = await payload.findGlobal({
    slug : "home-page",
    depth : 2
})
const Selectons = () => {
  return (
    <div>
        
    </div>
  )
}

export default Selectons