var like = async ()=>{
    let like = true
    return new Promise((likePost,unlikePost)=>{
        if(like){
            likePost("Post like")
        }
        else{
            unlikePost("Post Unlike")
        }
    })
}
var share = async ()=>{
    let share = true
    return new Promise((sharePost,unsharePost)=>{
        if(share){
            sharePost("Post Shared")
        }
        else{
            unsharePost("Post unshared")
        }
    })
}

var post = async () => {
  let create = true;
  let post = new Promise((createPost, deletePost) => {
    if (create) {
      createPost("Post Created");
    } else {
      deletePost("Post Deleted");
    }
  });
  var [posting, liking, sharing] =   await Promise.all([post,like(),share()])
  console.log(posting+"\n"+liking+"\n"+sharing)
  }
post();

