import './style.css'

function Post(props) {
    const post = props.post
  return (
    <div className="post">
        <h4>Title</h4>
        <p>{post.title}</p>
        <h4>Content</h4>
        <p>{post.body}</p>
    </div>
  )
}

export default Post