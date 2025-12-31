var post = new Promise((createPost, deletePost)=>{
createPost("Post Created")
})
post.then((res)=>{
    console.log(res)
})
.catch(()=>{
    console.log()
})