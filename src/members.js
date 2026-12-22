// Real member testimonials (shared by the home carousel, About Us and Testimonials pages).
// Quotes are shortened from the members' own written feedback.
export const members = [
  {
    name: 'Sanjana Hegde',
    role: 'Co-Founder, Do/Undo',
    quote:
      'I’m a lot stronger and far more comfortable in my own skin. I wasn’t confident running even 3 km, and now I’ve run three half marathons.',
    // Longer version for the featured spot on the Testimonials page
    story:
      'I joined mostly to slim down and get stronger. I’m a lot stronger and far more comfortable in my own skin. I’ve never been this consistent with fitness before, and I’ve now run three half marathons, which is huge for someone who wasn’t confident running even 3 km.',
    result: '3 Half Marathons',
    coach: 'Saket',
    image: '/photos/members/sanjana-hegde.jpg',
  },
  {
    name: 'Ankit Yadav',
    role: 'NHAI',
    quote:
      'My goal was to lose fat while keeping my muscle. Going from 95 kg to 88 kg has been really motivating.',
    result: '−7 kg',
    coach: 'Saket Pathak',
    image: '/photos/members/ankit-yadav.jpg',
  },
  {
    name: 'Pallavi Chauhan',
    role: 'Business Owner',
    quote:
      'A professional, clean and less crowded space. I love the focus on proper technique and form, not just lifting heavier.',
    result: 'Stronger Every Week',
    coach: 'Karan Dige',
    image: '/photos/members/pallavi-chauhan.jpg',
  },
  {
    name: 'Harsh Sharma',
    role: 'Student',
    quote:
      'As someone who hated gyms, this is now the place I look forward to every day. My coach pushes me to do my very best.',
    result: 'Body Recomposition',
    coach: 'Saket',
    image: '/photos/members/harsh-sharma.jpg',
  },
  {
    name: 'Viral Dave',
    role: 'Business',
    quote:
      'Great energy, a positive environment, and trainers who genuinely pay attention to your progress. I’ve seen real muscle and strength gains.',
    result: 'Muscle & Strength Gains',
    coach: 'Karan Dige',
    image: '/photos/members/viral-dave.jpg',
  },
  {
    name: 'Maitreya',
    role: 'Pilot',
    quote:
      'The focus isn’t just on lifting weights but on moving better. My strength, mobility and flexibility have all improved.',
    result: 'Better Mobility',
    coach: 'Karan Dige',
    image: '/photos/members/maitreya.jpg',
  },
]

export const initials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
