const recommendCareer = (skills, interests, careers) => {

  let results = [];

  careers.forEach(career => {

    let score = 0;

    career.requiredSkills.forEach(skill => {
      if (skills.includes(skill)) score += 2;
    });

    career.interests.forEach(interest => {
      if (interests.includes(interest)) score += 3;
    });

    results.push({
      career: career.careerName,
      score
    });

  });

  results.sort((a, b) => b.score - a.score);

  return results.slice(0, 3);
};

module.exports = recommendCareer;