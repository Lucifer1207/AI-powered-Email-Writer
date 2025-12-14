import { useState } from 'react'
import './App.css'
import { Box, Button, CircularProgress, Container, FormControl, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material';
import axios from 'axios';

function App() {
  const [emailContent,setEmailContent]=useState('');
  const [tone,setTone]=useState('');
  const [generatedReply,setGeneratedReply]=useState('');
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState('');
  const [copied, setCopied] = useState(false);



  const handleSubmit= async () =>{
    setLoading(true);
    setError('');
    try {
      const response = await axios.post("http://localhost:8080/api/email/generate", {
        emailContent,
        tone
      });
      setGeneratedReply(typeof response.data === 'string' ? response.data : JSON.stringify(response.data))
    } catch (error) {
      console.error(error);

    // ⭐ Hardcoded fallback message
    const fallback =
      "AI service is currently unavailable.\n\n" +
      "Here is a fallback auto-generated reply:\n\n" +
      "Thank you for your message. I appreciate your time and will get back to you as soon as possible.";

    setGeneratedReply(fallback);

    // Optional: still show error banner
    setError('Failed to generate AI reply, showing fallback response.');
    
    }
    finally{
      setLoading(false);
    }
  }


  return (
    <Container maxWidth="md" sx={{py:4}}>
      <Typography variant='h3' component='h1' gutterBottom>
        Email Reply Generator
      </Typography>
      <Box sx={{ mx:3 }}>
        <TextField
          fullWidth
          multiline
          rows={6}
          variant='outlined'
          label="Original Email Content"
          value={emailContent || ""}
          onChange={(e)=> setEmailContent(e.target.value)}
          sx={{mb:2}}
        />
        <FormControl fullWidth sx={{mb:2}}>
          <InputLabel>Tone ( Optional ) </InputLabel>
          <Select
            value={tone || ''}
            label={"Tone (Optional)"}
            onChange={(e)=> setTone(e.target.value)}
          >

            <MenuItem value="">None</MenuItem>
            <MenuItem value="Professional">Professional</MenuItem>
            <MenuItem value="Casual">Casual</MenuItem>
            <MenuItem value="Friendly">Friendly</MenuItem>

          </Select>
        </FormControl>
        <Button
          variant='contained'
          onClick={handleSubmit}
          disabled={!emailContent || loading}
          fullWidth 
        >
          {loading ? <CircularProgress size={24} /> : "Generate Reply"}
        </Button>
      </Box>

      {error && (
        <Typography color='error' sx={{mb:2}}>
         {error}
        </Typography>
      )}

      {generatedReply && (
        <Box sx={{mt:2}}>
          <Typography variant='h6' gutterBottom>
            Generated Reply
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={6}
            variant='outlined'
            value={generatedReply || ""}
            inputProps={{ readOnly: true }}
            sx={{
            backgroundColor: copied ? "rgba(43, 35, 156, 0.3)" : "white", // light green highlight
              transition: "background-color 0.6s ease"
            }}
          />

          <Button
            variant='outlined'
            sx={{mt:2}}
            onClick={() => {
              navigator.clipboard.writeText(generatedReply);
              setCopied(true);

              // Remove highlight after 2 second
              setTimeout(() => setCopied(false), 2000);
            }}
          >
            Copy to Clipboard
          </Button>
        </Box> 
      )}
    </Container>
  )
}

export default App
