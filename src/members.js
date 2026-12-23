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
    story:
      'I joined Infinity in February 2026 at 95 kg. My main goal was to lose body fat while maintaining muscle. I’m now at 88 kg, so I’ve lost 7 kg and I feel good about my progress. Training with Saket Pathak has been a really good experience, and I want to keep building on this and make fitness a regular part of my lifestyle.',
    result: '−7 kg',
    coach: 'Saket Pathak',
    image: '/photos/members/ankit-yadav.jpg',
  },
  {
    name: 'Pallavi Chauhan',
    role: 'Business Owner',
    quote:
      'A professional, clean and less crowded space. I love the focus on proper technique and form, not just lifting heavier.',
    story:
      'My goal was to improve my overall fitness and keep a consistent workout routine. I’ve noticed improvements in my training, exercise performance and overall strength. I enjoy working out at Infinity because it’s professional, clean and less crowded, and the well-maintained equipment and supportive coaches make it even better. I especially appreciate the focus on proper technique and form rather than simply lifting heavier weights.',
    result: 'Stronger Every Week',
    coach: 'Karan Dige',
    image: '/photos/members/pallavi-chauhan.jpg',
  },
  {
    name: 'Harsh Sharma',
    role: 'Student',
    quote:
      'As someone who hated gyms, this is now the place I look forward to every day. My coach pushes me to do my very best.',
    story:
      'I started off with excess fat and little muscle, and now I’m pushing more into muscle growth. As someone who hated gyms, this turned out to be the gym I look forward to coming to every day. My coach pushes me to do my very best, and the environment and the availability of almost all the equipment motivate me to come back and be better each day.',
    result: 'Body Recomposition',
    coach: 'Saket',
    image: '/photos/members/harsh-sharma.jpg',
  },
  {
    name: 'Viral Dave',
    role: 'Business',
    quote:
      'Great energy, a positive environment, and trainers who genuinely pay attention to your progress. I’ve seen real muscle and strength gains.',
    story:
      'My main goal was to gain muscle and build a stronger physique, and I’ve noticed good muscle gains and improvements in my overall strength and fitness. The gym has great energy, a positive environment, and trainers who genuinely pay attention to your progress. The training is well planned, the coaching is supportive, and you’re constantly encouraged to improve and stay consistent.',
    result: 'Muscle & Strength Gains',
    coach: 'Karan Dige',
    image: '/photos/members/viral-dave.jpg',
  },
  {
    name: 'Maitreya',
    role: 'Pilot',
    quote:
      'The focus isn’t just on lifting weights but on moving better. My strength, mobility and flexibility have all improved.',
    story:
      'My main goals were to lose body fat, improve mobility and build overall strength. I’ve noticed improvements in my strength, mobility, flexibility and overall fitness, and I feel more active. The training is well structured, and I like that the focus isn’t just on lifting weights but on improving overall movement. Karan focuses on proper technique and includes mobility work along with strength training, which makes a big difference.',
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

// URL-friendly id for a member, e.g. "Ankit Yadav" -> "ankit-yadav"
export const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-')

// Link that opens a member's full story on the Testimonials page
export const storyLink = (name) => `#testimonials/${slug(name)}`
