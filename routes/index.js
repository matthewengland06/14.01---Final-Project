var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next){
  try {
    req.db.query('SELECT * FROM todos;', (err, results) => {
      if (err) {
        console.error('Error fetching todos:', err);
        return res.status(500).send('Error fetching todos');
      }
      res.render('index', { title: 'My Simple TODO', todos: results });
    });
  } catch (error) {
    console.error('Error fetching items:', error);
    res.status(500).send('Error fetching items');
  }
});

router.post('/create', function (req, res, next) {
    const { task } = req.body;
    try {
      req.db.query('INSERT INTO todos (task) VALUES (?);', [task], (err, results) => {
        if (err) {
          console.error('Error adding todo:', err);
          return res.status(500).send('Error adding todo');
        }
        console.log('Todo added successfully:', results);
        // Redirect to the home page after adding
        res.redirect('/');
      });
    } catch (error) {
      console.error('Error adding todo:', error);
      res.status(500).send('Error adding todo');
    }
});

router.post('/delete', function (req, res, next) {
    const { id } = req.body;
    try {
      req.db.query('DELETE FROM todos WHERE id = ?;', [id], (err, results) => {
        if (err) {
          console.error('Error deleting todo:', err);
          return res.status(500).send('Error deleting todo');
        }
        console.log('Todo deleted successfully:', results);
        // Redirect to the home page after deletion
        res.redirect('/');
    });
    }catch (error) {
        console.error('Error deleting todo:', error);
        res.status(500).send('Error deleting todo:');
    }
});

var express = require('express');
var router = express.Router();

// Landing
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Home Page' });
});

// Menu
router.get('/menu', function(req, res, next) {
  res.render('menu', { title: 'Menu' });
});

// About
router.get('/about', function(req, res, next) {
  res.render('about', { title: 'About Us' });
});

// Contact
router.get('/contact', function(req, res, next) {
  res.render('contact', { title: 'Contact Us' });
});


// Comment timestamp
function getTimeAgo(date) {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + ' years ago';
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + ' months ago';
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + ' days ago';
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + ' hours ago';
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + ' minutes ago';
  return 'Just now';
}

// Comments
router.get('/comment', function(req, res, next) {
  const page = parseInt(req.query.page) || 1;
  const limit = 10;
  const offset = (page - 1) * limit;

  req.db.query('SELECT COUNT(*) AS total FROM comments;', (err, countResult) => {
    if (err) {
      console.error('Error counting comments:', err);
      return renderLoadError(res);
    }

    const totalComments = countResult[0].total;
    const totalPages = Math.ceil(totalComments / limit) || 1;

    const query = 'SELECT * FROM comments ORDER BY created_at DESC LIMIT ? OFFSET ?;';
    req.db.query(query, [limit, offset], (err, results) => {
      if (err) {
        console.error('Error fetching comments:', err);
        return renderLoadError(res);
      }

      const formattedComments = results.map(comment => ({
        ...comment,
        timeAgo: getTimeAgo(comment.created_at)
      }));

      res.render('comment', { 
        title: 'Comment',
        comments: formattedComments,
        currentPage: page,
        totalPages: totalPages,
        error: req.query.error || null,
        success: req.query.success === 'true'
      });
    });
  });
});

router.post('/comment', function(req, res, next) {
  let { name, message } = req.body;

  // Trims whitespace
  name = name ? name.trim() : '';
  message = message ? message.trim() : '';

  // Checks for empty fields
  if (!name || !message) {
    return res.redirect('/comment?error=' + encodeURIComponent('Fields cannot be empty.'));
  }

  // Checks length
  if (name.length > 100) {
    return res.redirect('/comment?error=' + encodeURIComponent('Name must be 100 characters or fewer.'));
  }
  if (message.length > 500) {
    return res.redirect('/comment?error=' + encodeURIComponent('Message must be 500 characters or fewer.'));
  }

  const query = 'INSERT INTO comments (name, message) VALUES (?, ?);';
  req.db.query(query, [name, message], (err, results) => {
    if (err) {
      console.error('Error saving comment:', err);
      return res.redirect('/comment?error=' + encodeURIComponent("We couldn't save your comment right now. Please try again."));
    }
    res.redirect('/comment?success=true');
  });
});

function renderLoadError(res) {
  return res.status(500).render('comment', {
    title: 'Leave a Comment',
    comments: [],
    page: 1,
    totalPages: 1,
    loadError: "We couldn't load comments right now. Please try again in a few minutes.",
    error: null,
    success: false
  });
}

module.exports = router;