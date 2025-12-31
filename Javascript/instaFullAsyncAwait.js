var like = async () => {
  let like = false;
  return new Promise((likePost, unlikePost) => {
    if (like) {
      likePost("Post liked");
    } else {
      unlikePost("Post Unliked");
    }
  });
};
var share = async () => {
  let share = false;
  return new Promise((sharePost, unsharePost) => {
    if (share) {
      sharePost("Post Shared");
    } else {
      unsharePost("Post Unshared");
    }
  });
};
var post = async () => {
  let create = true;
  let post = new Promise((createPost, deletePost) => {
    if (create) {
      createPost("Post Created");
    } else {
      deletePost("Post Deleted");
    }
  });
  await Promise.allSettled([post, like(), share()]).then((res) => {
    res.forEach((r) => console.log(r.value || r.reason));
  });
};
post();
