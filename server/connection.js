import mongoose from "mongoose"

async function mongoconnect(url) {
   return mongoose.connect(url)

}
export default mongoconnect