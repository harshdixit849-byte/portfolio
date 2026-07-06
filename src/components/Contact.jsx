import { useState } from 'react'

function Contact() {
  // simple state for the form fields
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault() // stop the page from refreshing
    setSubmitted(true)
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <section id="contact">
      <h2>Contact Me</h2>
      <p>Feel free to reach out using the form below.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <textarea
          placeholder="Your Message"
          rows="4"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        ></textarea>
        <button type="submit" className="btn">Send Message</button>

        {submitted && (
          <p className="success-msg">
            Thanks! Your message has been captured (this demo does not send real emails).
          </p>
        )}
      </form>
    </section>
  )
}

export default Contact
