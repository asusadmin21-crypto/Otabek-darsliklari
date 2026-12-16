using System;
using System.Globalization;
using System.Speech.Recognition;
using System.Windows;
using Word = Microsoft.Office.Interop.Word;

namespace OfflineWordDictation;

public partial class MainWindow : Window
{
    private SpeechRecognitionEngine? _recognizer;
    private Word.Application? _wordApp;
    private Word.Document? _document;

    public MainWindow()
    {
        InitializeComponent();
        InitializeSpeech();
        OpenWord();
    }

    private void InitializeSpeech()
    {
        try
        {
            var culture = new CultureInfo("en-US");
            _recognizer = new SpeechRecognitionEngine(culture);
            _recognizer.LoadGrammar(new DictationGrammar());
            _recognizer.SpeechRecognized += OnSpeechRecognized;
            _recognizer.SetInputToDefaultAudioDevice();
        }
        catch (Exception ex)
        {
            StatusText.Text = "Speech engine unavailable";
            MessageBox.Show($"Speech engine failed to initialize: {ex.Message}", "Error", MessageBoxButton.OK, MessageBoxImage.Error);
        }
    }

    private void OpenWord()
    {
        try
        {
            _wordApp = new Word.Application();
            _wordApp.Visible = true;
            _document = _wordApp.Documents.Add();
            _wordApp.Activate();
            StatusText.Text = "Word opened";
        }
        catch (Exception ex)
        {
            StatusText.Text = "Word not available";
            MessageBox.Show($"Word could not be opened: {ex.Message}", "Error", MessageBoxButton.OK, MessageBoxImage.Error);
        }
    }

    private void StartButton_Click(object sender, RoutedEventArgs e)
    {
        if (_recognizer is null)
        {
            return;
        }

        try
        {
            _recognizer.RecognizeAsync(RecognizeMode.Multiple);
            StatusText.Text = "Listening...";
        }
        catch (Exception ex)
        {
            MessageBox.Show($"Unable to start recognition: {ex.Message}", "Error", MessageBoxButton.OK, MessageBoxImage.Error);
        }
    }

    private void StopButton_Click(object sender, RoutedEventArgs e)
    {
        if (_recognizer is null)
        {
            return;
        }

        try
        {
            _recognizer.RecognizeAsyncStop();
            StatusText.Text = "Stopped";
        }
        catch (Exception ex)
        {
            MessageBox.Show($"Unable to stop recognition: {ex.Message}", "Error", MessageBoxButton.OK, MessageBoxImage.Error);
        }
    }

    private void OnSpeechRecognized(object? sender, SpeechRecognizedEventArgs e)
    {
        var text = e.Result.Text;
        InsertTextIntoWord(text);
    }

    private void InsertTextIntoWord(string text)
    {
        if (_wordApp is null || _document is null)
        {
            return;
        }

        try
        {
            var selection = _wordApp.Selection;
            selection.TypeText(text + " ");
        }
        catch (Exception ex)
        {
            MessageBox.Show($"Could not insert into Word: {ex.Message}", "Error", MessageBoxButton.OK, MessageBoxImage.Error);
        }
    }

    protected override void OnClosed(EventArgs e)
    {
        try
        {
            _recognizer?.Dispose();
            _document?.Close();
            _wordApp?.Quit();
        }
        catch
        {
            // Intentionally ignored in shutdown path.
        }

        base.OnClosed(e);
    }
}
