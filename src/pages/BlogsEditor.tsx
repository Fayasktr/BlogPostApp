import './Styles/BlogsEditor.css'
function BlogsEditor() {
  return (
    <div className="editor-page">
      <div className="editor-container">

        <div className="editor-header">
          <h1></h1>
          <p></p>
        </div>

        <form className="blog-editor">

          <div className="editor-group">
            <label></label>
            <input />
          </div>

          <div className="editor-group">
            <label></label>
            <select>
              <option></option>
            </select>
          </div>

          <div className="editor-group">
            <label></label>
            <textarea />
          </div>

          <div className="editor-actions">
            <button className="cancel-btn"></button>
            <button className="publish-btn"></button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default BlogsEditor;