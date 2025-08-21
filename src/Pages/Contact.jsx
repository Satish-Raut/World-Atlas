export const Contact = () => {

    const handelFormSubmit =(formData) =>{
        console.log(formData.entries())
        console.log(Object.fromEntries(formData.entries()));

    }

  return (
    <section className="section-contact">
      <h2 className="container-title">Contact Us</h2>

      <div className="contact-wrapper">
        <form action={handelFormSubmit}>
          <input
            type="text"
            required
            autoComplete="off"
            placeholder="Enter your Name "
            name="userName"
            className="form-control"
          />
          <input
            type="email"
            className="form-control"
            required
            autoComplete="off"
            placeholder="Enter your email "
            name="Email"
          />

          <textarea
            name="message"
            className="form-control"
            rows={10}
            placeholder="Enter your message"
            required
            autoComplete="off"
          ></textarea>

          <button type="submit" value="send">
            Send
          </button>
        </form>
      </div>
    </section>
  );
};
