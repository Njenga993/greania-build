import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { company } from '../data/company';
import { servicesData } from '../data/services';

const SERVICE_ID = 'service_u2y43y5';
const INQUIRY_TEMPLATE = 'template_mcnmix9';
const REPLY_TEMPLATE = 'template_reuva7c';
const PUBLIC_KEY = '1vAxsJqP1mc24_3I7';

function QuoteForm() {
  const [params] = useSearchParams();
  const [state, setState] = useState('idle'); // idle, sending, sent, failed
  const asked = servicesData.find((s) => s.slug === params.get('service'));

  const send = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState('sending');
    try {
      // The project type and site go into the message, so the existing
      // EmailJS template works without any changes.
      await emailjs.send(SERVICE_ID, INQUIRY_TEMPLATE, {
        user_name: data.user_name,
        user_email: data.user_email,
        phone: data.phone,
        message: `Project: ${data.project}\nSite: ${data.site || 'Not given'}\n\n${data.message}`,
      }, PUBLIC_KEY);
    } catch (error) {
      console.error('Quote request failed', error);
      setState('failed');
      return;
    }
    setState('sent');
    form.reset();
    // The request already arrived, so a failed confirmation email is not an error for the visitor.
    emailjs.send(SERVICE_ID, REPLY_TEMPLATE, {
      name: data.user_name,
      email: data.user_email,
      title: 'Your Inquiry to Greania Build Solutions',
    }, PUBLIC_KEY).catch((error) => console.error('Confirmation email failed', error));
  };

  return (
    <section className="section wrap" id="quote">
      <div className="quote">
        <div className="panel quote-info">
          <h2>Tell us what you want to build</h2>
          <p>The first consultation is free. We reply within 24 hours.</p>
          <dl className="contact-list">
            <div><dt>Phone and WhatsApp</dt><dd><a href={company.tel}>{company.phone}</a></dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd></div>
            <div><dt>Office</dt><dd>{company.address}</dd></div>
            <div><dt>Hours</dt>{company.hours.map((h) => <dd key={h}>{h}</dd>)}</div>
          </dl>
        </div>

        <form className="form" onSubmit={send}>
          <label>Your name<input name="user_name" autoComplete="name" required /></label>
          <label>Phone<input name="phone" type="tel" autoComplete="tel" required /></label>
          <label className="full">Email<input name="user_email" type="email" autoComplete="email" required /></label>
          <label>What do you want to build?
            <select name="project" key={asked?.slug} defaultValue={asked?.title ?? 'Not sure yet'}>
              <option>Not sure yet</option>
              {servicesData.map((s) => <option key={s.slug}>{s.title}</option>)}
              <option>Something else</option>
            </select>
          </label>
          <label>Where is the site?<input name="site" placeholder="Town or county" /></label>
          <label className="full">About the project
            <small>Size, budget and when you want to start all help.</small>
            <textarea name="message" rows="5" required />
          </label>
          <button type="submit" className="btn btn-main full" disabled={state === 'sending'}>
            {state === 'sending' ? 'Sending' : 'Request a quote'}
          </button>
          <div className="full" role="status">
            {state === 'sent' && <p className="form-status">Request sent. We will reply within 24 hours.</p>}
            {state === 'failed' && (
              <p className="form-status bad">
                Your request was not sent. Check your connection and try again, or <a href={company.whatsapp}>message us on WhatsApp</a>.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

export default QuoteForm;
