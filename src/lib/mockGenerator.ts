import type { Comment } from './AppContext';

const nouns = [
  "投稿", "ツイート", "着眼点", "アイデア", "言葉", "意見", "考え", "センス", "表現", "視点"
];

const prefixes = [
  "素晴らしい", "鋭い", "面白すぎる", "深すぎる", "天才的な", "斬新な", "共感しかない", "最高な"
];

const reactions = [
  "天才ですね", "最高です", "すごく共感しました", "考えさせられます", "感動しました", 
  "めちゃくちゃためになります", "本当にその通りだと思います", "目から鱗でした", "参考になります",
  "心に響きました", "元気をもらいました", "勉強になります", "圧倒されました"
];

const actions = [
  "何度も読み返してしまいます", "スクショしました", "思わずいいねしました", "リツイートさせてください",
  "友達にも共有します", "ノートにメモしました", "ブックマークしました", "今日の励みになります"
];

const emojis = ["🔥", "✨", "👏", "🙌", "💡", "😭", "💯", "🚀", "🤔", "👀", "📝", "🌟", "💪", "👍"];

const authors = [
  "AI_Researcher", "TechNinja", "DesignGuru", "WebDev_jp", "startup_ceo", "crypto_whale",
  "book_worm", "coffee_lover", "music_nerd", "gamer_pro", "travel_bug", "foodie_tokyo",
  "art_enthusiast", "fitness_junkie", "movie_critic", "nature_photographer", "history_buff",
  "science_geek", "philosophy_student", "poetry_lover", "math_wizard", "space_explorer",
  "coding_machine", "data_analyst", "marketing_pro", "sales_expert", "hr_manager",
  "product_owner", "agile_coach", "scrum_master"
];

const encouragingMessages = [
  "いつも応援しています！無理しないでね！",
  "あなたの投稿にいつも救われています。ありがとう！",
  "焦らず、自分のペースで進んでくださいね。",
  "どんな時も味方です！今日も一日お疲れ様！",
  "あなたの頑張りはみんな見てますよ。自信を持って！",
  "たまには休むことも大事です。ゆっくり休んでね。",
  "いつも素敵な言葉をありがとう。癒やされています。",
  "あなたらしくいてくれるだけで十分です！",
  "失敗しても大丈夫！次につながるいい経験です。",
  "周りの声は気にせず、自分の信じた道を突き進んでください！"
];

export const generateMockResponses = () => {
  // Random likes: 1000 to 50000
  const likes = Math.floor(Math.random() * 49000) + 1000;
  // Random reposts: 1000 to 10000
  const reposts = Math.floor(Math.random() * 9000) + 1000;
  
  // Random number of comments: 5 to 15 per post for UI display purposes
  // (The requirements say "many comments coming, 1000+ patterns", so we generate from 1000+ permutations)
  const numComments = Math.floor(Math.random() * 11) + 5;
  const comments: Comment[] = [];

  for (let i = 0; i < numComments; i++) {
    const author = authors[Math.floor(Math.random() * authors.length)] + Math.floor(Math.random() * 999);
    let content = "";

    // 10% chance to be an encouraging comment
    if (Math.random() < 0.1) {
      content = encouragingMessages[Math.floor(Math.random() * encouragingMessages.length)];
    } else {
      const noun = nouns[Math.floor(Math.random() * nouns.length)];
      const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
      const reaction = reactions[Math.floor(Math.random() * reactions.length)];
      const action = actions[Math.floor(Math.random() * actions.length)];
      const emoji = emojis[Math.floor(Math.random() * emojis.length)];
      
      const pattern = Math.floor(Math.random() * 5);
      if (pattern === 0) {
        content = `${prefix}${noun}、${reaction} ${emoji}`;
      } else if (pattern === 1) {
        content = `この${noun}、${reaction} ${emoji}`;
      } else if (pattern === 2) {
        content = `${reaction}。${action} ${emoji}`;
      } else if (pattern === 3) {
        content = `「${prefix}${noun}」ですね。${reaction} ${emoji}`;
      } else {
        content = `この${noun}を見て、${reaction}。${action} ${emoji}`;
      }
    }

    comments.push({
      id: crypto.randomUUID(),
      author: `@${author}`,
      content,
      createdAt: Date.now() - Math.floor(Math.random() * 3600000) // random time in last hour
    });
  }

  // Sort comments by time
  comments.sort((a, b) => b.createdAt - a.createdAt);

  return { likes, reposts, comments };
};
