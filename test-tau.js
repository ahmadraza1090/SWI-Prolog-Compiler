import pl from 'tau-prolog';

const session = pl.create(1000);
const code = `
  likes(sam, dahl).
  likes(sam, chips).
  likes(sam, cheese).
`;
const query = `likes(sam, X).`;

session.consult(code, {
  success: function() {
    session.query(query, {
      success: function(goal) {
        session.answer({
          success: function(answer) {
            console.log(session.format_answer(answer));
          },
          error: function(err) {
            console.error(err);
          },
          fail: function() {
            console.log("false.");
          },
          limit: function() {
            console.log("limit exceeded.");
          }
        });
      },
      error: function(err) {
        console.error(err);
      }
    });
  },
  error: function(err) {
    console.error(err);
  }
});
